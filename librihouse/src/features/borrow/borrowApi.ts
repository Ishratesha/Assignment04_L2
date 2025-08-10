import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const borrowApi = createApi({
  reducerPath: 'borrowApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://library-back-office.onrender.com/api' }),
  tagTypes: ['Borrow'],
  endpoints: (builder) => ({
    borrowBook: builder.mutation({
      query: (data) => ({
        url: 'borrow',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Borrow'],
    }),
    getBorrowSummary: builder.query({
      query: () => 'borrow',
      providesTags: ['Borrow'],
    }),
  }),
});

export const {
  useBorrowBookMutation,
  useGetBorrowSummaryQuery,
} = borrowApi;
