import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { JobFilters, } from "../../types/job";
import { fetchJobById, fetchJobs } from "@/app/services/jobs-services";

export function useJobs(filters: JobFilters) {
    return useInfiniteQuery({
        queryKey: ['jobs', filters],
        queryFn: ({ pageParam = 1 }) => fetchJobs({ page: pageParam, pageSize: 2, filters }),
        getNextPageParam: (lastPage: any) => {
            const { page, pageCount } = lastPage.meta.pagination;
            if (page < pageCount) {
                return page + 1;
            }
            return;
        },
        initialPageParam: 1,
    });
}

export function useJob(documentId: string) {
    return useQuery({
        queryKey: ['job', documentId],
        queryFn: () => fetchJobById(documentId),
        enabled: !!documentId
    })
}