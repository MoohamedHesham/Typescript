import type { NoteBook } from "./NoteBook.js";

// 1. Base Class - User

export class User {
  public readonly id: number;
  public name: string;
  protected email: string;
  private password: string;
  protected phone: string;
  private _age!: number;

  // 5. Aggregation: a User HAS notebooks, but the notebooks are created
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age; // goes through the setter -> validation (18..60)
  }


  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error(`Invalid age (${value}). Age must be between 18 and 60.`);
    }
    this._age = value;
  }


  public checkPassword(password: string): boolean {
    return this.password === password;
  }

  public changePassword(oldPassword: string, newPassword: string): boolean {
    if (!this.checkPassword(oldPassword)) return false;
    this.password = newPassword;
    return true;
  }

  public getEmail(): string {
    return this.email;
  }


  public addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.includes(notebook)) {
      this.notebooks.push(notebook);
    }
  }

  public removeNotebook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) return false;
    this.notebooks.splice(index, 1); // notebook object itself still exists
    return true;
  }

  public getNotebooks(): NoteBook[] {
    return [...this.notebooks];
  }


  public displayInfo(): void {
    console.log(`ID    : ${this.id}`);
    console.log(`Name  : ${this.name}`);
    console.log(`Email : ${this.email}`);
    console.log(`Phone : ${this.phone}`);
    console.log(`Age   : ${this.age}`);
    console.log(`Notebooks: ${this.notebooks.length}`);
  }
}
