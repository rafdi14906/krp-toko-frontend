import { useAuth } from "@/context/AuthContext";
import { handleApiResponse } from "@/lib/api/apiHelper";
import { authService } from "@/lib/api/auth";
import { useEffect } from "react";

export default function RefreshToken() {
  const { token, refresh } = useAuth();

  const handleRefreshToken = async () => {
    try {
      const response = await authService.refresh(token?.access_token || '');
      console.log(response)
  
      const data = await handleApiResponse(response);
      refresh(data)
    } catch (err) {
      throw new Error('Error while refresh token');
    }
  }

  useEffect(() => {
    handleRefreshToken();
  })
}