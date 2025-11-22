import axios from "axios";
import { JobFilters } from "../types/job";


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export async function fetchJobs({ page, pageSize, filters }:
    { page: number, pageSize: number, filters: JobFilters }) {

    const query = new URLSearchParams();
    query.set('pagination[page]', String(page));
    query.set('pagination[pageSize]', String(pageSize));
    query.set('populate[company][populate]', 'logo');

    if (filters.search) {
        query.set('filters[jobTitle][$containsi]', filters.search);
    }
    if (filters.jobType) {
        query.set('filters[jobType][$eq]', filters.jobType);
    }
    if (filters.workPlace) {
        query.set('filters[workPlace][$eq]', filters.workPlace);
    }
    if (filters.seniority) {
        query.set('filters[senority][$eq]', filters.seniority);
    }

    const res = await axios.get(`${API_URL}/api/jobs?${query.toString()}`)
    return res.data;
}

export async function fetchJobById(documentId: string) {
    const query = new URLSearchParams();
    query.set('populate[benefits]', 'true');
    query.set('populate[aboutRole]', 'true');
    query.set('populate[whatWeDo]', 'true');
    query.set('populate[waysToWork]', 'true');
    query.set('populate[company][populate]', 'logo');

    const res = await axios.get(`${API_URL}/api/jobs/${documentId}?${query.toString()}`)
    return res.data;
}