import { Component } from '@angular/core';
import { filterRequests } from './filter';
import { REQUESTS, STATUS_LABELS } from './requests';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  readonly labels = STATUS_LABELS;
  selectedFilter = 'all';
  filteredRequests = filterRequests(REQUESTS, this.selectedFilter);

  setStatusFilter(value: string): void {
    this.selectedFilter = value;
    this.filteredRequests = filterRequests(REQUESTS, value);
  }
}
