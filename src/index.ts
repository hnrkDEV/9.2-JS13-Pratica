/* Escreva um programa contendo uma Collection Queue (Fila) de Objetos do tipo string, para organizar uma fila por ordem de chegada dos Clientes de um Banco. O programa deverá ter um Menu que aceitará as opções 0, 1, 2 e 3:
1: Adicionar um novo Cliente na fila. Deve solicitar o nome do Cliente.
2: Listar todos os Clientes na fila
3: Chamar (retirar) uma pessoa da fila 
0: O programa deve ser finalizado. 
Caso a fila esteja vazia, o programa deverá informar que a fila está vazia ao tentar retirar (chamar) um cliente da fila.
 */

import readline = require("readline-sync");
import { Queue } from "./Queue";

let fila = new Queue<string>();

let option;
do {
  console.log("*****************************");
  console.log("1 - Adicionar Cliente na Fila");
  console.log("2 - Listar todos os Clientes");
  console.log("3 - Retirar Cliente da Fila");
  console.log("0 - Sair");
  console.log("*****************************");
  option = readline.questionInt("escolha uma opcao: ");
  if (option === 1) {
    let client: string = readline.question("Digite o nome do cliente: ");
    fila.enqueue(client);
  }
  if (option === 2) {
    fila.printQueue();
  }
  if (option === 3) {
    fila.dequeue();
  }
} while (option !== 0);

console.log("Programa encerrado!");
