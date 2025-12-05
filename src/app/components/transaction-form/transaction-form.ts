import { Component, EventEmitter, Output } from '@angular/core';
import { Transaction } from '../../models/transaction';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.html',
  styleUrls: ['./transaction-form.css']
})
export class TransactionFormComponent {
  @Output() transactionAdded = new EventEmitter<Transaction>();

  categories = [
    'Salário', 'Alimentação', 'Transporte', 'Moradia', 
    'Lazer', 'Saúde', 'Educação', 'Outros'
  ];

  transaction: Transaction = {
    type: 'receita',
    description: '',
    category: '',
    amount: 0,
    date: new Date()
  };

  onSubmit() {
    if (this.transaction.description && this.transaction.category && this.transaction.amount > 0) {
      this.transactionAdded.emit({...this.transaction});
      this.resetForm();
    }
  }

  resetForm() {
    this.transaction = {
      type: 'receita',
      description: '',
      category: '',
      amount: 0,
      date: new Date()
    };
  }
}