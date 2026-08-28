export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  graduationYear: number;
}

export interface Resume {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
  techSkills: string[];
  softSkills: string[];
  languages: string[];
  certifications: string[];
  domain: string;
  seniority: string;
  availability: string;
  hobbies: string;
  experiences: Experience[];
  education: Education[];
}
