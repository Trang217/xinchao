export interface RegisterInfo {
  name: string;
  email: string;
  password: string;
  address: string;
  phoneNumber: string;
  roles?: string[];
}

export interface LoginInfo {
  email: string;
  password: string;
}

export interface UpdateUserInfo {
  name?: string;
  email?: string;
  password?: string;
  address?: string;
  phoneNumber?: string;
  imageFile?:File;
}

export interface UserDetail {
  name?: string;
  email?: string;
  password?: string;
  address?: string;
  phoneNumber?: string;
  imageFile?:File;
  profileUrl?:string
}
