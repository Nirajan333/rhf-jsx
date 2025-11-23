import {useForm} from 'react-hook-form';
import {DevTool} from '@hookform/devtools';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';

// let renderCount = 0;

const schema = yup.object({
  username: yup.string().required("Username is required").min(3, "Username must be at least 3 characters"),
  email: yup.string().email("Invalid email format").required("Email is required"),
  channel: yup.string().required("Channel is required")
})

export const YouTubeForm = () => {

  // renderCount++

 
  const form = useForm({resolver: yupResolver(schema)})
  const {register, control, handleSubmit, formState:{errors}} = form

  const onSubmit = (data)=>{
    console.log("Form submitted", data);
  }
  return (
    <div>
      {/* <h1>Count = ({renderCount/2})</h1> React Strict Mode renders twice in dev mode */}
        <form onSubmit= {handleSubmit(onSubmit)} noValidate>
            <label htmlFor="username">Username</label>
            <input type="text" id='username' {...register("username")} />

            <label htmlFor="email">Email</label>
            <input type="email" id='email' {...register("email")} />

            <label htmlFor="channel">Channel</label>
            <input type="text" id='channel' {...register("channel")} />

            <button>Submit</button>
        </form>
        <DevTool control={control}/>
    </div>
  )
}
