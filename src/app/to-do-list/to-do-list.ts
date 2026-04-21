import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { __makeTemplateObject } from 'tslib';

@Component({
  selector: 'app-to-do-list',
  imports: [FormsModule],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.css',
})
export class ToDoList {

  task="";

  taskList:{id: number, task:string} []=[]

  addTask(){
    this.taskList.push({id:this.taskList.length+1, task:this.task})
    this.task=''
    console.log(this.taskList);
    
  }

  deleteTask(taskId:number){
    this.taskList=this.taskList.filter((item)=>item.id!=taskId);
  }
}
