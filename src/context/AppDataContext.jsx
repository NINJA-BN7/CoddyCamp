import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_COURSES,
  INITIAL_GROUPS,
  INITIAL_STUDENTS,
  INITIAL_PAYMENTS,
  INITIAL_COINSHOP,
} from '../data/mockData';

const AppDataContext = createContext();

const loadStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

export const AppDataProvider = ({ children }) => {
  const [courses, setCourses] = useState(() =>
    loadStorage('coddy_courses', INITIAL_COURSES)
  );
  const [groups, setGroups] = useState(() =>
    loadStorage('coddy_groups', INITIAL_GROUPS)
  );
  const [students, setStudents] = useState(() =>
    loadStorage('coddy_students', INITIAL_STUDENTS)
  );
  const [payments, setPayments] = useState(() =>
    loadStorage('coddy_payments', INITIAL_PAYMENTS)
  );
  const [shopItems, setShopItems] = useState(() =>
    loadStorage('coddy_shop', INITIAL_COINSHOP)
  );
  const [leads, setLeads] = useState(() => loadStorage('coddy_leads', []));

  useEffect(() => {
    localStorage.setItem('coddy_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('coddy_groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('coddy_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('coddy_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('coddy_shop', JSON.stringify(shopItems));
  }, [shopItems]);

  useEffect(() => {
    localStorage.setItem('coddy_leads', JSON.stringify(leads));
  }, [leads]);

  // Kurslar CRUD
  const addCourse = (course) => {
    setCourses((prev) => [
      {
        ...course,
        id: Date.now(),
        groupsCount: Number(course.groupsCount) || 1,
        studentsCount: Number(course.studentsCount) || 15,
      },
      ...prev,
    ]);
  };

  const updateCourse = (updated) => {
    setCourses((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((item) => item.id !== id));
  };

  // Guruhlar
  const addGroup = (group) => {
    setGroups((prev) => [
      {
        ...group,
        id: Date.now(),
        mentorAvatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      },
      ...prev,
    ]);
  };

  // O‘quvchilar va Coinlar
  const addStudent = (student) => {
    setStudents((prev) => [
      {
        ...student,
        id: Date.now(),
        coins: Number(student.coins) || 100,
        avatar:
          'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80',
      },
      ...prev,
    ]);
  };

  const addCoinsToStudent = (studentId, amount) => {
    setStudents((prev) =>
      prev.map((st) =>
        st.id === studentId ? { ...st, coins: st.coins + Number(amount) } : st
      )
    );
  };

  // Coinshop xaridi
  const purchaseShopItem = (itemId, studentId) => {
    const item = shopItems.find((i) => i.id === itemId);
    if (!item || item.stock <= 0) return { success: false, message: 'Mahsulot tugagan' };

    if (studentId) {
      const student = students.find((s) => s.id === Number(studentId));
      if (!student) return { success: false, message: 'O‘quvchi topilmadi' };
      if (student.coins < item.price) {
        return {
          success: false,
          message: `Balans yetarli emas! Sizda ${student.coins} coin mavjud.`,
        };
      }
      setStudents((prev) =>
        prev.map((s) =>
          s.id === student.id ? { ...s, coins: s.coins - item.price } : s
        )
      );
    }

    setShopItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, stock: i.stock - 1 } : i))
    );
    return { success: true };
  };

  // To‘lovlar
  const addPayment = (payment) => {
    setPayments((prev) => [{ ...payment, id: Date.now() }, ...prev]);
  };

  // Arizalar
  const addLead = (lead) => {
    setLeads((prev) => [
      { ...lead, id: Date.now(), createdAt: new Date().toLocaleDateString('uz-UZ') },
      ...prev,
    ]);
  };

  return (
    <AppDataContext.Provider
      value={{
        courses,
        groups,
        students,
        payments,
        shopItems,
        leads,
        addCourse,
        updateCourse,
        deleteCourse,
        addGroup,
        addStudent,
        addCoinsToStudent,
        purchaseShopItem,
        addPayment,
        addLead,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);