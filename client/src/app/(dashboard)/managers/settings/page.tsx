"use client";

import SettingsForm from "@/components/SettingsForm";
import {
  useGetAuthUserQuery,
  useUpdateManagerSettingsMutation,
} from "@/state/api";
import { Manager } from "@/types/prismaTypes";
import React from "react";

const ManagerSettings = () => {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  const [updateManager] = useUpdateManagerSettingsMutation();

  console.log("AUTH USER:", authUser);

  if (isLoading) return <>Loading...</>;

  const initialData = {
    name: (authUser?.userInfo as Manager)?.name ?? "",
    email: (authUser?.userInfo as Manager)?.email ?? "",
    phoneNumber: (authUser?.userInfo as Manager)?.phoneNumber ?? "",
  };

  const handleSubmit = async (data: typeof initialData) => {
    await updateManager({
      cognitoId: authUser?.cognitoInfo?.userId,
      ...data,
    });
  };

  return (
    <SettingsForm
      initialData={initialData}
      onSubmit={handleSubmit}
      userType="manager"
    />
  );
};

export default ManagerSettings;
