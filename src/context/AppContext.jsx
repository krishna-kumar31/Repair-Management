import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadStorage, saveStorage } from '../utils/storage.js';
import { authCredentials, defaultCustomers, defaultRepairs, defaultShopSettings } from '../services/config.js';
import { formatCurrency, formatDate, generateServiceId, getStatusOptions } from '../utils/helpers.js';

const STORAGE_KEYS = {
  AUTH: 'mtm_auth',
  SETTINGS: 'mtm_settings',
  REPAIRS: 'mtm_repairs',
  CUSTOMERS: 'mtm_customers',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [auth, setAuth] = useState({ isAuthenticated: false, user: null });
  const [settings, setSettings] = useState(defaultShopSettings);
  const [repairs, setRepairs] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const savedSettings = loadStorage(STORAGE_KEYS.SETTINGS, defaultShopSettings);
    const savedRepairs = loadStorage(STORAGE_KEYS.REPAIRS, defaultRepairs);
    const savedCustomers = loadStorage(STORAGE_KEYS.CUSTOMERS, defaultCustomers);
    const savedAuth = loadStorage(STORAGE_KEYS.AUTH, null);

    setSettings(savedSettings);
    setRepairs(savedRepairs);
    setCustomers(savedCustomers);

    if (savedAuth?.isAuthenticated && savedAuth.user) {
      setAuth(savedAuth);
    }
  }, []);

  useEffect(() => {
    saveStorage(STORAGE_KEYS.SETTINGS, settings);
    saveStorage(STORAGE_KEYS.REPAIRS, repairs);
    saveStorage(STORAGE_KEYS.CUSTOMERS, customers);
    saveStorage(STORAGE_KEYS.AUTH, auth);
  }, [settings, repairs, customers, auth]);

  const login = ({ username, password }) => {
    const owner = authCredentials.owner;
    const staff = authCredentials.staff;

    if (username === owner.username && password === owner.password) {
      const user = { ...owner };
      setAuth({ isAuthenticated: true, user });
      return { success: true, user };
    }

    if (username === staff.username && password === staff.password) {
      const user = { ...staff };
      setAuth({ isAuthenticated: true, user });
      return { success: true, user };
    }

    return { success: false, message: 'Invalid username or password.' };
  };

  const logout = () => setAuth({ isAuthenticated: false, user: null });

  const saveCustomer = (customer) => {
    const normalizedPhone = customer.phone?.trim();
    const existing = customers.find(
      (item) => item.phone === normalizedPhone || item.alternatePhone === normalizedPhone || item.serviceId === customer.serviceId
    );

    if (existing) {
      const updated = customers.map((item) =>
        item.id === existing.id ? { ...item, ...customer, updatedAt: new Date().toISOString() } : item
      );
      setCustomers(updated);
      return existing.id;
    }

    const newCustomer = {
      id: generateServiceId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...customer,
    };
    setCustomers([newCustomer, ...customers]);
    return newCustomer.id;
  };

  const createRepair = (data) => {
    const serviceId = generateServiceId();
    const newRepair = {
      id: serviceId,
      serviceId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: data.status || 'received',
      amount: Number(data.amount || 0),
      advance: Number(data.advance || 0),
      balance: Number(data.balance || 0),
      ...data,
    };

    setRepairs([newRepair, ...repairs]);

    if (data.customerName || data.phone) {
      saveCustomer({
        serviceId,
        name: data.customerName,
        phone: data.phone,
        alternatePhone: data.alternatePhone,
        device: data.deviceType,
        brand: data.brand,
        model: data.model,
      });
    }

    return newRepair;
  };

  const updateRepair = (repairId, updates) => {
    setRepairs(
      repairs.map((repair) =>
        repair.id === repairId
          ? {
              ...repair,
              ...updates,
              amount: Number(updates.amount ?? repair.amount),
              advance: Number(updates.advance ?? repair.advance),
              balance: Number(updates.balance ?? repair.balance),
              updatedAt: new Date().toISOString(),
            }
          : repair
      )
    );
  };

  const deleteRepair = (repairId) => setRepairs(repairs.filter((repair) => repair.id !== repairId));

  const updateCustomer = (customerId, updates) => {
    setCustomers(
      customers.map((customer) =>
        customer.id === customerId ? { ...customer, ...updates, updatedAt: new Date().toISOString() } : customer
      )
    );
  };

  const trackRepair = ({ serviceId, phone }) => {
    const query = serviceId?.trim() || phone?.trim();
    if (!query) return null;

    const foundByService = repairs.find((repair) => repair.serviceId.toLowerCase() === query.toLowerCase());
    if (foundByService) return foundByService;

    const foundByPhone = repairs.find((repair) => repair.phone?.includes(query) || repair.alternatePhone?.includes(query));
    return foundByPhone || null;
  };

  const backupData = () => JSON.stringify({ settings, repairs, customers }, null, 2);

  const restoreData = (payload) => {
    try {
      const parsed = typeof payload === 'string' ? JSON.parse(payload) : payload;
      setSettings({ ...defaultShopSettings, ...parsed.settings });
      setRepairs(Array.isArray(parsed.repairs) ? parsed.repairs : []);
      setCustomers(Array.isArray(parsed.customers) ? parsed.customers : []);
      return { success: true };
    } catch (error) {
      return { success: false, message: 'Unable to restore data. Please verify the file format.' };
    }
  };

  const summary = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const monthly = new Date().getMonth();
    const counts = repairs.reduce(
      (acc, repair) => {
        acc.total += 1;
        acc[repair.status] = (acc[repair.status] || 0) + 1;
        if (repair.createdAt?.startsWith(today)) acc.today += 1;
        if (new Date(repair.createdAt).getMonth() === monthly) acc.monthly += 1;
        acc.revenue += Number(repair.amount || 0);
        return acc;
      },
      { total: 0, today: 0, monthly: 0, revenue: 0, received: 0, diagnosis: 0, waiting: 0, repairing: 0, ready: 0, delivered: 0 }
    );

    return {
      totalRepairs: counts.total,
      pending: counts.received + counts.diagnosis + counts.waiting + counts.repairing,
      ready: counts.ready,
      delivered: counts.delivered,
      todayRepairs: counts.today,
      monthlyRepairs: counts.monthly,
      revenue: counts.revenue,
      counts,
      recentRepairs: repairs.slice(0, 6),
    };
  }, [repairs]);

  return (
    <AppContext.Provider
      value={{
        auth,
        settings,
        setSettings,
        repairs,
        customers,
        login,
        logout,
        addRepair: createRepair,
        updateRepair,
        deleteRepair,
        addCustomer: saveCustomer,
        updateCustomer,
        trackRepair,
        backupData,
        restoreData,
        summary,
        isOwner: auth.user?.role === 'owner',
        isStaff: auth.user?.role === 'staff',
        formatDate,
        formatCurrency,
        statusOptions: getStatusOptions(),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
