import { Controller, useForm } from "react-hook-form"
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Select, SelectContent, SelectTrigger, SelectItem, SelectValue } from "./ui/select"
import { useContext } from "react"
import { useDispatch } from "react-redux"
import { addTransaction } from "@/features/transactionSlice"

function Form() {
  const dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      price: null,
      operation: '',
    },
  })

  const onSubmit = async (data) => {
    dispatch(addTransaction(data))
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log(data)
    reset()
  }

  return (
    <div className="max-w-[340px] w-[100%] my-0 mx-auto">
      <Card className="border border-slate-300">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>
            <h1>Напишите операции</h1>
          </CardHeader>
          
          <CardContent>
            {errors.title && <span className="text-red-500 text-xs">{errors.title.message}</span>}
            <Input
              className="mb-5"
              placeholder="Заголовок"
              {...register("title", { required: "Это поле обязательно" })}
            />
            
            {errors.price && <span className="text-red-500 text-xs">{errors.price.message}</span>}
            <Input
              type="number"
              className="mb-5"
              placeholder="Цена"
              {...register("price" , {required: "Это поле обязательно", valueAsNumber: true })}
            />
            <Controller
              name="operation"
              control={control}
              defaultValue="sale"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="h-12 mb-5">
                    <SelectValue placeholder="Тип операции" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">Продажа</SelectItem>
                    <SelectItem value="buy">Покупка</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />


          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 text-[16px] rounded-md"
            >
              {isSubmitting ? "Отправка..." : "Добавить"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}

export default Form