import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Eye, EyeOff, Lock, Mail, Building2, LogIn, AlertCircle, CheckCircle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/Alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/Tabs'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loginSuccess, setLoginSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState('email')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const from = location.state?.from?.pathname || '/'

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const result = await login(data.email, data.password)
      if (result.success) {
        setLoginSuccess(true)
        // Add a small delay to show success message before redirecting
        setTimeout(() => {
          navigate(from, { replace: true })
        }, 1500)
      } else {
        setError('root', { message: result.error })
      }
    } catch (error) {
      setError('root', { message: error.message })
    } finally {
      setIsLoading(false)
    }
  }
  
  // Reset success state when component unmounts
  useEffect(() => {
    return () => {
      setLoginSuccess(false)
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Sign in to your Employee Management System
          </p>
        </div>

        {loginSuccess ? (
          <Card className="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center justify-center space-y-3 text-center">
                <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/50">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl font-semibold text-green-800 dark:text-green-400">
                  Login Successful
                </CardTitle>
                <CardDescription className="text-green-700 dark:text-green-300">
                  You are being redirected to the dashboard...
                </CardDescription>
                <div className="mt-2 h-1 w-24 overflow-hidden rounded-full bg-green-200 dark:bg-green-800">
                  <div className="h-full w-full origin-left animate-progress bg-green-500 dark:bg-green-400"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-lg border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold">Sign in</CardTitle>
              <CardDescription>
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="email">Email</TabsTrigger>
                  <TabsTrigger value="employee-id">Employee ID</TabsTrigger>
                </TabsList>
                <TabsContent value="email" className="mt-0">
                  <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    {errors.root && (
                      <Alert variant="destructive" className="py-2">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{errors.root.message}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium">
                        Email address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          {...register('email')}
                          type="email"
                          id="email"
                          className="pl-10"
                          placeholder="Enter your email"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="password" className="block text-sm font-medium">
                          Password
                        </label>
                        <a href="#" className="text-xs font-medium text-primary hover:text-primary/80">
                          Forgot password?
                        </a>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          {...register('password')}
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          className="pl-10 pr-10"
                          placeholder="Enter your password"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-sm text-destructive">{errors.password.message}</p>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <label htmlFor="remember-me" className="text-sm">
                        Remember me for 30 days
                      </label>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <>
                          <LogIn className="h-4 w-4" />
                          <span>Sign in</span>
                        </>
                      )}
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="employee-id" className="mt-0">
                  <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-2">
                      <label htmlFor="employee-id" className="block text-sm font-medium">
                        Employee ID
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="text"
                          id="employee-id"
                          className="pl-10"
                          placeholder="Enter your employee ID"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="password-id" className="block text-sm font-medium">
                          Password
                        </label>
                        <a href="#" className="text-xs font-medium text-primary hover:text-primary/80">
                          Forgot password?
                        </a>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          id="password-id"
                          className="pl-10 pr-10"
                          placeholder="Enter your password"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        id="remember-me-id"
                        name="remember-me-id"
                        type="checkbox"
                        className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <label htmlFor="remember-me-id" className="text-sm">
                        Remember me for 30 days
                      </label>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <>
                          <LogIn className="h-4 w-4" />
                          <span>Sign in</span>
                        </>
                      )}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-0">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">Demo Accounts</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-xs text-gray-600 dark:text-gray-400">
                <div className="space-y-1 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="font-semibold text-primary">Admin</p>
                  <p>admin@ems.com</p>
                  <p>admin123</p>
                </div>
                <div className="space-y-1 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="font-semibold text-primary">Manager</p>
                  <p>manager@ems.com</p>
                  <p>manager123</p>
                </div>
                <div className="space-y-1 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="font-semibold text-primary">Employee</p>
                  <p>employee@ems.com</p>
                  <p>employee123</p>
                </div>
              </div>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  )
}
