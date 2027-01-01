
import { supabase } from './supabase';

export interface StudentRegistration {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

// Register a student
export const registerStudent = async ({
  fullName,
  email,
  phoneNumber,
  password,
}: StudentRegistration) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone_number: phoneNumber,
      },
    },
  });

  if (error) {
    throw error;
  }

  return data;
};

// Login and verify the database role
export const loginStudent = async (
  email: string,
  password: string,
) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, role')
    .eq('id', data.user.id)
    .single();

  console.log('Profile lookup result:', {
    profile,
    profileError,
  });

  if (profileError || !profile || profile.role !== 'student') {
    await supabase.auth.signOut();

    throw new Error(
      'This account is not authorised for student access.',
    );
  }

  // Record successful student login
  const { error: activityError } = await supabase
    .from('student_activity')
    .insert({
      student_id: data.user.id,
      activity_type: 'login',
    });

  if (activityError) {
    console.error('Student activity recording error:', activityError);
  }

  return {
    ...data,
    profile,
  };
};

// Logout
export const logoutUser = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
};
