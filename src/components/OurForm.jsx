import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// let renderCount = 0;

const schema = yup.object({
  username: yup
    .string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  channel: yup.string().required("Channel is required"),
  comments: yup.string(),
  gender: yup.string().required("Gender is required"),
  country: yup.string().required("Country is required"),
  food: yup.array().min(1, "Select at least one food you like").nullable()
});

export const OurForm = () => {
  // renderCount++

  const form = useForm({ resolver: yupResolver(schema) });
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = (data) => {
    console.log("Form submitted", data);
  };
  return (
    <div>
      {/* <h1>Count = ({renderCount/2})</h1> React Strict Mode renders twice in dev mode */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="username">Username</label>
        <input type="text" id="username" placeholder={errors.username?.message} {...register("username")} />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder={errors.email?.message}  {...register("email")} />

        <label htmlFor="channel">Channel</label>
        <input type="text" id="channel" placeholder={errors.channel?.message}  {...register("channel")} />

        <label htmlFor="comments">Comments</label>
        <textarea id="comments" placeholder={errors.comments?.message}  {...register("comments")} />

        <p>Select your gender</p>
        <label for="male">Male</label>
        <input type="radio" id="male" value="male" {...register("gender")} />
        <br />
        <label for="female">Female</label>
        <input
          type="radio"
          id="female"
          value="female"
          {...register("gender")}
        />
        <br />
        <label for="other">Other</label>
        <input type="radio" id="other" value="other" {...register("gender")} />
        <br />
        <br />
        <p>{errors.gender?.message}</p>
        <label for="country">Select Country</label>
        <select {...register("country")}>
          <option value="">Select Country</option>
          <option value="Nepal">Nepal</option>
          <option value="India">India</option>
          <option value="China">China</option>
        </select>
        <p>{errors.country?.message}</p>
        <p>What Foods Do You Like:</p>
        <input type="checkbox" id="pizza" value="pizza" {...register("food")}/>
        <label for="pizza">Pizza</label>
        <input type="checkbox" id="burger" value="burger" {...register("food")}/>
        <label for="burger">Burger</label>
        <input type="checkbox" id="sushi" value="sushi" {...register("food")}/>
        <label for="sushi">Sushi</label>
        <input type="checkbox" id="momo" value="momo" {...register("food")}/>
        <label for="momo">Momo</label>
        <p>{errors.food?.message}</p>
        <br/><br/>
        <button>Submit</button>
      </form>
      <DevTool control={control} />
    </div>
  );
};
