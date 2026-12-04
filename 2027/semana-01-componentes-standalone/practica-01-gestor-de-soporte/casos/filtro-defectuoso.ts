import type { SupportRequest } from './requests';

export function filterRequests(requests: readonly SupportRequest[], value: string): readonly SupportRequest[] {
    switch (value) {
        case 'all':
            return requests;
        case 'open':
        case 'in_progress':
        case 'resolved':
            return requests.filter(request => request.status === value);
        default:
            return requests;
    }
}
