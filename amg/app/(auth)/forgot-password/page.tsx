import AuthForm from '@/components/AuthForm'
export default function ForgotPassword() { return <AuthForm title="Reset password" sub="Enter your email to continue." fields={ [['Email address','email']] } cta="Continue" next="/login" links={ [['Back to login','/login']] }/> }
