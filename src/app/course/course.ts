import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {

  courses = [
    {
      id:1,
      title:'c++',
      description:'c++ programming basics',
      image:'c.webp'
    },
     {
      id:2,
      title:'java',
      description:'Java programming basics',
      image:'java.webp'
    }
  ]
}
