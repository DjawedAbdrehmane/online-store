import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/utils/validators';
import { authService } from '@/services/authService';
import useAuthStore from '@/stores/useAuthStore';
import Button from '@/components/Button/Button';
import SEOHead from '@/components/SEOHead/SEOHead';
import { SITE_NAME } from '@/utils/constants';
import styles from './AuthPage.module.scss';

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      const result = await authService.register(data);
      login(result.user);
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead title="Create Account" description="Create your Ömrüm account" />
      <div className={styles.page}>
        <div className={styles.card}>
          <Link to="/" className={styles.logo}>
            {SITE_NAME}
          </Link>
          <h1 className={styles.title}>Create Account</h1>
          <p className={styles.subtitle}>Join the Ömrüm family</p>

          {serverError && (
            <div className={styles.error} role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="reg-first" className={styles.label}>
                  First Name
                </label>
                <input
                  id="reg-first"
                  type="text"
                  autoComplete="given-name"
                  className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`}
                  placeholder="Ali"
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <span className={styles.fieldError}>
                    {errors.firstName.message}
                  </span>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="reg-last" className={styles.label}>
                  Last Name
                </label>
                <input
                  id="reg-last"
                  type="text"
                  autoComplete="family-name"
                  className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`}
                  placeholder="Yılmaz"
                  {...register('lastName')}
                />
                {errors.lastName && (
                  <span className={styles.fieldError}>
                    {errors.lastName.message}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="reg-email" className={styles.label}>
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                placeholder="you@example.com"
                {...register('email')}
              />
              {errors.email && (
                <span className={styles.fieldError}>{errors.email.message}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="reg-password" className={styles.label}>
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                placeholder="Min. 8 characters"
                {...register('password')}
              />
              {errors.password && (
                <span className={styles.fieldError}>
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="reg-confirm" className={styles.label}>
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type="password"
                autoComplete="new-password"
                className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                placeholder="Repeat your password"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <span className={styles.fieldError}>
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              className={styles.submitBtn}
            >
              Create Account
            </Button>
          </form>

          <p className={styles.switchText}>
            Already have an account?{' '}
            <Link to="/login" className={styles.switchLink}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
