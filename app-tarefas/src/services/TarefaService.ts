import {
  collection,
  doc,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { Tarefa } from '../types/Tarefa';

const COLECAO = 'tarefas';

export async function listarTarefasPorLista(listaId: string): Promise<Tarefa[]> {
  const q = query(collection(db, COLECAO), where('listaId', '==', listaId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Tarefa));
}

// "Join" manual: tarefas não têm usuarioId (só listas têm), então primeiro
// buscamos as listas do usuário e depois as tarefas cujo listaId está entre
// os ids dessas listas.
export async function listarTarefasPorListas(listaIds: string[]): Promise<Tarefa[]> {
  if (listaIds.length === 0) return [];
  const q = query(collection(db, COLECAO), where('listaId', 'in', listaIds));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Tarefa));
}

export async function adicionarTarefa(dados: Omit<Tarefa, 'id'>): Promise<Tarefa> {
  const ref = await addDoc(collection(db, COLECAO), dados);
  return { id: ref.id, ...dados };
}

// updateDoc mescla: só o campo concluida muda, titulo e listaId são mantidos.
export async function marcarConcluida(id: string, concluida: boolean): Promise<void> {
  const ref = doc(db, COLECAO, id);
  await updateDoc(ref, { concluida });
}

export async function removerTarefa(id: string): Promise<void> {
  const ref = doc(db, COLECAO, id);
  await deleteDoc(ref);
}
