// Mock login service for frontend testing (no backend coupling)

export interface LoginRequest {
  role: string;
}

export interface LoginResponse {
  token: string;
  userResponse: {
    pucCenterCode: string;
    id: number;
    username: string;
    role: string;
  };
  message?: string;
}

// Mock user data for each role
const mockUsers: Record<string, Omit<LoginResponse, 'message'>> = {
  ADMIN: {
    token: "mock-token-admin-" + Date.now(),
    userResponse: {
      id: 1,
      username: "admin",
      role: "ADMIN",
      pucCenterCode: "ADMIN-001"
    }
  },
  CASHIER: {
    token: "mock-token-cashier-" + Date.now(),
    userResponse: {
      id: 2,
      username: "cashier",
      role: "CASHIER",
      pucCenterCode: "CASHIER-001"
    }
  },
  PCB_VERIFIER: {
    token: "mock-token-pcb-" + Date.now(),
    userResponse: {
      id: 3,
      username: "pcb-verifier",
      role: "PCB_VERIFIER",
      pucCenterCode: "PCB-001"
    }
  },
  SITE_VERIFIER: {
    token: "mock-token-site-" + Date.now(),
    userResponse: {
      id: 4,
      username: "site-verifier",
      role: "SITE_VERIFIER",
      pucCenterCode: "SITE-001"
    }
  },
  PUC_CENTER_USER: {
    token: "mock-token-puc-" + Date.now(),
    userResponse: {
      id: 5,
      username: "pucc-user",
      role: "PUC_CENTER_USER",
      pucCenterCode: "PUC-CENTER-001"
    }
  }
};

// Mock login function - returns user data for selected role
export const loginUser = async (
  loginData: LoginRequest
): Promise<LoginResponse> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const user = mockUsers[loginData.role];
  
  if (!user) {
    throw new Error(`Invalid role: ${loginData.role}`);
  }

  return {
    ...user,
    message: `Logged in as ${loginData.role}`
  };
};