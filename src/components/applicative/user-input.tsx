import {
    Field,
    FieldLabel,
    FieldError,
    FieldGroup,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import UserInputSchema from "@/schemas/user-input"
import type UserInputType from "@/types/user-input"



const UserInput = () => {

    const form = useForm<UserInputType>({
        resolver: zodResolver(UserInputSchema),
    })

    const onSubmit = (data: UserInputType) => {
        console.log(data)
    }


    return (
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>

        <FieldGroup>
        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-rhf-demo-title">
                Message
              </FieldLabel>
              <Input
                {...field}
                id="form-rhf-demo-title"
                aria-invalid={fieldState.invalid}
                placeholder="Login button not working on mobile"
                autoComplete="off"
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      </form>
    )
}


export default UserInput;