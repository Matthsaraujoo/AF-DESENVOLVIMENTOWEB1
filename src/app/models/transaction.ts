export interface Transaction {
  _id?: string;
  type: 'receita' | 'despesa';
  description: string;
  category: string;
  amount: number;
  date: Date;
}