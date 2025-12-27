export type PaginationType = {
  page: number;
  limit: number;
};

export type Paginated<T> = {
  data: T[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasMore: boolean;
    hasPrevious: boolean;
    next: number;
    previous: number;
  };
};
