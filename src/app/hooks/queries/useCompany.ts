
import { fetchCompanyById } from "@/app/services/company-services";
import { useQuery } from "@tanstack/react-query";

export function useCompany(documentId: string) {
    return useQuery({
        queryKey: ['company', documentId],
        queryFn: () => fetchCompanyById(documentId),
        enabled: !!documentId
    })
}