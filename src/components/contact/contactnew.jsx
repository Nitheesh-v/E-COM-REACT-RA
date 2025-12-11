import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
    name: z.string().min(3, { message: "Name is required and should be at least 3 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    message: z.string().min(5, { message: "Message is required (min 5 chars)" }),
});

export const Contactnew = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onhandlesubmit = (data) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onhandlesubmit)}>
            <div className="flex flex-col justify-center items-center p-7 gap-5">
                {/* Name */}
                <div className="flex flex-col justify-start items-start">
                    <label htmlFor="name">Name</label>
                    <input
                        name="name"
                        id="name"
                        className="border border-red-600"
                        {...register("name")}
                    />
                    {errors.name?.message && <p className="text-red-500">{errors.name?.message}</p>}
                </div>

                {/* Email */}
                <div className="flex flex-col justify-start items-start">
                    <label htmlFor="email">Email</label>
                    <input
                        name="email"
                        id="email"
                        className="border border-red-600"
                        {...register("email")}
                    />
                    {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                </div>

                {/* Message */}
                <div className="flex flex-col justify-start items-start">
                    <label htmlFor="message">Message</label>
                    <textarea
                        name="message"
                        id="message"
                        className="border border-green-600"
                        {...register("message")}
                    />
                    {errors.message && <p className="text-red-500">{errors.message.message}</p>}
                </div>

                <button className="bg-pink-700 text-white rounded-2xl shadow-md p-5 sm:hover:bg-blue-700 md:hover:bg-yellow-500">
                    Submit
                </button>
            </div>
        </form>
    );
};
