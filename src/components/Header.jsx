import s1 from "../assets/s1.png"
import s3 from "../assets/s3.png"
import s5 from "../assets/s5.png"
import Button from "@mui/material/Button";

export default function Header() {
    return(
        <>
        <div className="bg-[#191919] flex justify-between items-center p-3 w-[95%] m-auto mt-5">
        <img src={s1} alt="" />
        <div className=" hidden md:block flex justify-center items-center md:gap-4">
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#0F0F0F" }}>
            Contained
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#CE7D63" }}>
            Contained
          </Button>
        </div>
        <div className="block md:hidden">
          <img src={s5} alt=""  />
        </div>
      </div>
      <div className="mt-20">
        <div className="flex justify-center gap-10">
          <div className="bg-[#191919] p-5 md:w-[700px] rounded-2xl w-[100%]">
            <h1 className="text-5xl font-bold md:mt-10 md:w-[450px] w-[100%]">
              Digital Solutions
              That Drive Success
            </h1>
            <br />
            <p className="text-gray-500">
              At NexGen, we believe in the transformative power of digital
              solutions. Our team of experts is dedicated to helping businesses
              like yours thrive in the fast-paced digital landscape.
            </p>
          </div>
          <div className="md:block hidden">
            <img src={s3} alt="" className="w-[400px]" />
          </div>
        </div>
      </div>
        </>
    )
}