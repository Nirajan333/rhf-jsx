import {useForm} from 'react-hook-form';
import {DevTool} from '@hookform/devtools';

// let renderCount = 0;

export const YouTubeForm = () => {

  // renderCount++

  const form = useForm()
  const {register, control, handleSubmit} = form

  const onSubmit = (data)=>{
    console.log("Form submitted", data);
  }
  return (
    <div>
      {/* <h1>Count = ({renderCount/2})</h1> React Strict Mode renders twice in dev mode */}
        <form onSubmit= {handleSubmit(onSubmit)} noValidate>
            <label htmlFor="username">Username</label>
            <input type="text" id='username' {...register("username", {required: "Username is required."})} />

            <label htmlFor="email">Email</label>
            <input type="email" id='email' {...register("email", {
              pattern:{
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email format."
}
})}/>

            <label htmlFor="channel">Channel</label>
            <input type="text" id='channel' {...register("channel", {required: "Channel is required."})} />

            <button>Submit</button>
        </form>
        <DevTool control={control}/>
    </div>
  )
}
