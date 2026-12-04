import AuthForm from '@/components/AuthForm'
export default function Login() { return <AuthForm title="Welcome back" sub="Sign in to continue to your workspace." fields={ [['Email address','email'],['Password','password']] } cta="Log in" next="/home" links={ [['Forgot password?','/forgot-password'],['Create account','/register']] }/> }
