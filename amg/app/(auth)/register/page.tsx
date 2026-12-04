import AuthForm from '@/components/AuthForm'
export default function Register() { return <AuthForm title="Create account" sub="It takes under a minute." fields={ [['Full name','text'],['Email address','email'],['Password','password']] } cta="Create account" next="/home" links={ [['Already have an account? Log in','/login']] }/> }
