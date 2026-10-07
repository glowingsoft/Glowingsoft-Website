import { createApi } from '@reduxjs/toolkit/query/react';
import API_ROUTES from '../apiRoutes';
import { customFetchBaseQuery } from '../customFetchBaseQuery';

export const contactUsApi = createApi({
  reducerPath: 'contactUsApi',
  baseQuery: customFetchBaseQuery(),

  endpoints: (builder) => ({
    contactUs: builder.mutation({
      query: (contactUs) => ({
        url: API_ROUTES.CONTACT_US,
        method: 'POST',
        body: contactUs,
      }),
    }),

    projectRequest: builder.mutation({
      query: (projectReq) => ({
        url: API_ROUTES.PROJECT_REQ,
        method: 'POST',
        body: projectReq,
      }),
    }),
  }),
});

export const { useContactUsMutation, useProjectRequestMutation } = contactUsApi;
