import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
   projects = [
    {
      title: 'Samsung ATCI Ecommerce',
      description: 'Worked on enterprise-level e-commerce platform using Angular (Spartacus). Built checkout, cart, and profile flows with API integrations and global feature enhancements.',
      tech: ['Angular', 'Spartacus', 'SAP Commerce', 'RxJS']
    },
    {
      title: 'Cricket Auction App',
      description: 'Real-time auction platform for players with dynamic bidding system and responsive UI.',
      tech: ['Angular', 'Node.js', 'MongoDB']
    },
    {
      title: 'GymBot',
      description: 'Fitness assistant app that helps users track workouts and provides recommendations.',
      tech: ['Angular', 'REST APIs', 'TypeScript']
    }
  ];
}
