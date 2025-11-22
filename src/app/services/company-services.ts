import axios from "axios";


const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export async function fetchCompanyById(documentId: string) {
    const query = new URLSearchParams();
    query.set('populate', '*');

    const res = await axios.get(
        `${API_URL}/api/companies/${documentId}?${query.toString()}`)
    return res.data;
}