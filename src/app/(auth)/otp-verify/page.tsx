import OtpVerify from "@/modules/auth/components/organisms/otpverify";



export default function Otpverify(){

  // test

 const email = "samiatest38@gmail.com"

  return (
    <>
       
        <OtpVerify email={email} />
    </>
    
  )
  
  
}
