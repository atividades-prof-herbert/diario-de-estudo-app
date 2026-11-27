import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { Lista } from '../types/Lista';

const COLECAO = 'listas';

export async function listarListasPorUsuario(usuarioId: string): Promise<Lista[]> {
  const q = query(collection(db, COLECAO), where('usuarioId', '==', usuarioId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Lista));
}

export async function buscarListaPorId(id: string): Promise<Lista | undefined> {
  const ref = doc(db, COLECAO, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return undefined;
  return { id: snapshot.id, ...snapshot.data() } as Lista;
}

export async function adicionarLista(dados: Omit<Lista, 'id'>): Promise<Lista> {
  const ref = await addDoc(collection(db, COLECAO), dados);
  return { id: ref.id, ...dados };
}

export async function atualizarLista(id: string, dados: Partial<Omit<Lista, 'id'>>): Promise<void> {
  const ref = doc(db, COLECAO, id);
  await updateDoc(ref, dados);
}

export async function removerLista(id: string): Promise<void> {
  const ref = doc(db, COLECAO, id);
  await deleteDoc(ref);
}
