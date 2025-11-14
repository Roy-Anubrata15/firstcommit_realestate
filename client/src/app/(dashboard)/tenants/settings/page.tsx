"use client";

import SettingsForm from "@/components/SettingsForm";
import {
  useGetAuthUserQuery,
  useUpdateTenantSettingsMutation,
} from "@/state/api";
import { Tenant } from "@/types/prismaTypes";
import React from "react";

const TenantSettings = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  const [updateTenant] = useUpdateTenantSettingsMutation();

  console.log("AUTH USER:", authUser);

  if (isLoading) return <>Loading...</>;

  const initialData = {
    name: (authUser?.userInfo as Tenant)?.name ?? "",
    email: (authUser?.userInfo as Tenant)?.email ?? "",
    phoneNumber: (authUser?.userInfo as Tenant)?.phoneNumber ?? "",
  };

  const handleSubmit = async (data: typeof initialData) => {
    await updateTenant({
      cognitoId: authUser?.cognitoInfo?.userId,
      ...data,
    });
  };

  return (
    <SettingsForm
      initialData={initialData}
      onSubmit={handleSubmit}
      userType="tenant"
    />
  );
};

export default TenantSettings;
