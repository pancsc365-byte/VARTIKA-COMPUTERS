export interface Course {
  id: string;
  name: string;
  duration: string;
  fees: string;
  image: string;
  description: string;
}

export interface Student {
  id: string;
  regNo: string;
  regDate: string;
  name: string;
  fatherName: string;
  dob: string;
  qualification: string;
  otherQualification?: string;
  courseId: string;
  mobile: string;
  email: string;
  address: string;
  photoUrl?: string; // Base64 or Object URL
  signatureUrl?: string; // Base64 or Object URL
}

export interface Certificate {
  certNo: string;
  studentId: string;
  courseName: string; // Captured at time of issue in case course changes
  fromDate: string;
  tillDate: string;
  marks: string;
  grade: string;
  issueDate: string;
}

export interface Message {
  id: string;
  name: string;
  contact: string;
  subject: string;
  message: string;
  date: string;
  type: 'inquiry' | 'join_request';
  courseInterest?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}