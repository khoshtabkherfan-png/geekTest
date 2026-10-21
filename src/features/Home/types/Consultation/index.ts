export enum Grade {
  Tenth = 1,
  Eleventh = 2,
  Twelfth = 3,
  Graduate = 4,
}

export enum FieldOfStudy {
  Science = 1,
  Math = 2,
  Humanities = 3,
}

export enum PreferredContactTime {
  Morning = 1,
  Noon = 2,
  Afternoon = 3,
  Evening = 4,
}

export const GRADE_OPTIONS: Array<{ value: Grade; label: string }> = [
  { value: Grade.Tenth, label: "دهم" },
  { value: Grade.Eleventh, label: "یازدهم" },
  { value: Grade.Twelfth, label: "دوازدهم" },
  { value: Grade.Graduate, label: "فارغ‌التحصیل" },
];

export const FIELD_OF_STUDY_OPTIONS: Array<{
  value: FieldOfStudy;
  label: string;
}> = [
  { value: FieldOfStudy.Science, label: "تجربی" },
  { value: FieldOfStudy.Math, label: "ریاضی" },
  { value: FieldOfStudy.Humanities, label: "انسانی" },
];

export const CONTACT_TIME_OPTIONS: Array<{
  value: PreferredContactTime;
  label: string;
}> = [
  { value: PreferredContactTime.Morning, label: "صبح (۹ تا ۱۲)" },
  { value: PreferredContactTime.Noon, label: "ظهر (۱۲ تا ۱۵)" },
  { value: PreferredContactTime.Afternoon, label: "عصر (۱۵ تا ۱۸)" },
  { value: PreferredContactTime.Evening, label: "شب (۱۸ تا ۲۱)" },
];

export type CreateFreeConsultationPayload = {
  fullName: string;
  mobileNumber: string;
  grade: Grade;
  fieldOfStudy: FieldOfStudy;
  city: string;
  preferredContactTime: PreferredContactTime;
};

export type ConsultationFormState = {
  fullName: string;
  mobileNumber: string;
  grade: Grade | null;
  fieldOfStudy: FieldOfStudy | null;
  city: string;
  preferredContactTime: PreferredContactTime | null;
};

export type ConsultationFormErrors = Partial<
  Record<keyof ConsultationFormState, string>
>;

export type ApiResponse<T = unknown> = {
  isSuccess: boolean;
  message?: string;
  errorCode?: string;
  statusCode?: number;
  data?: T;
};
