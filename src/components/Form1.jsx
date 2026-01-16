import React from "react";
import { useForm } from "react-hook-form";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";


function Form1() {
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting}
    } = useForm({
        defaultValues: {
            username: '',
            email: '',
            role: 'user'
        }
    })
    
    const onSubmit = async (data) => {

        await new Promise((resolve) => setTimeout(resolve, 1000));

        alert(`Пользователь ${data.username} успешно создан!`)

        reset()
    }

    // ... внутри функции Form ...

return (
    // mx-auto центрирует форму, mt-10 дает отступ сверху
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Регистрация</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Поле Имя */}
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1">Имя пользователя</Label>
                <Input
                    {...register('username', {
                        required: 'Это поле обязательно',
                        minLength: { value: 3, message: 'Минимум 3 символа' }
                    })}
                />
                {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
            </div>

            {/* Поле Email */}
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1">Email</Label>
                <Input
                    type="text"
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...register('email', {
                        required: 'Email обязателен',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Неверный формат почты'
                        }
                    })}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Поле Роль */}
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1">Роль</Label>
                <select 
                    className="w-full border border-gray-300 rounded-md p-2 bg-white"
                    {...register('role')}
                >
                    <option value="user">Пользователь</option>
                    <option value="admin">Админ</option>
                </select>
            </div>

            <Button 
                type="submit" 
                className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
                
                {isSubmitting ? 'Загрузка...' : 'Зарегистрироваться'}
            </Button>
        </form>
    </div>
)
}

export default Form1