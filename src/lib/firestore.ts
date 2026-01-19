import { db } from "./firebase";
import {
  addDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  doc,
} from "firebase/firestore";

export const addProject = async (data: any) => {
  return await addDoc(collection(db, "projects"), data);
};

export const getProjects = async () => {
  const snap = await getDocs(collection(db, "projects"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateProject = async (id: string, data: any) => {
  return await updateDoc(doc(db, "projects", id), data);
};

export const deleteProject = async (id: string) => {
  return await deleteDoc(doc(db, "projects", id));
};


// ----------------- BLOGS CRUD -----------------

export const addBlog = async (data: any) => {
  return await addDoc(collection(db, "blogs"), data);
};

export const getBlogs = async () => {
  const snap = await getDocs(collection(db, "blogs"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateBlog = async (id: string, data: any) => {
  return await updateDoc(doc(db, "blogs", id), data);
};

export const deleteBlog = async (id: string) => {
  return await deleteDoc(doc(db, "blogs", id));
};


// ----------------- CATEGORIES CRUD -----------------

export const addCategory = async (data: any) => {
  return await addDoc(collection(db, "categories"), data);
};

export const getCategories = async () => {
  const snap = await getDocs(collection(db, "categories"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateCategory = async (id: string, data: any) => {
  return await updateDoc(doc(db, "categories", id), data);
};

export const deleteCategory = async (id: string) => {
  return await deleteDoc(doc(db, "categories", id));
};


// ----------------- TESTIMONIALS CRUD -----------------

export const addTestimonial = async (data: any) => {
  return await addDoc(collection(db, "testimonials"), data);
};

export const getTestimonials = async () => {
  const snap = await getDocs(collection(db, "testimonials"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateTestimonial = async (id: string, data: any) => {
  return await updateDoc(doc(db, "testimonials", id), data);
};

export const deleteTestimonial = async (id: string) => {
  return await deleteDoc(doc(db, "testimonials", id));
};


// ----------------- CAREERS CRUD -----------------

export const addCareer = async (data: any) => {
  return await addDoc(collection(db, "careers"), data);
};

export const getCareers = async () => {
  const snap = await getDocs(collection(db, "careers"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateCareer = async (id: string, data: any) => {
  return await updateDoc(doc(db, "careers", id), data);
};

export const deleteCareer = async (id: string) => {
  return await deleteDoc(doc(db, "careers", id));
};
