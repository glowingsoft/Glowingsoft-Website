// import { createApi } from '@reduxjs/toolkit/query/react';
// import API_ROUTES from '../apiRoutes';
// import { customFetchBaseQuery } from '../customFetchBaseQuery';

// export const categoriesApi = createApi({
//   reducerPath: 'categoriesApi',
//   baseQuery: customFetchBaseQuery(),
//   tagTypes: ['category'],

//   endpoints: (builder) => ({
//     addCategory: builder.mutation({
//       query: (newCategory) => ({
//         url: API_ROUTES.CONTACT_US,
//         method: 'POST',
//         body: newCategory,
//       }),
//       invalidatesTags: ['category'],
//     }),
//   }),
// });

// export const { useAddCategoryMutation } = categoriesApi;
