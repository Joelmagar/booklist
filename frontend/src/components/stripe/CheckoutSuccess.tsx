import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";

export default function CheckoutSuccess() {
  const navigate = useNavigate();
  const handleReturn = () => {
    navigate("/");
  };
  return (
    <>
      <div className=" flex justify-center bg-background h-screen w-screen items-center">
        <Card className="w-1/3  h-1/2 space-y-4 ">
          <CardHeader className="text-green-500 font-bold text-4xl tracking-tight text-center">
            Payment Success
          </CardHeader>
          <CardContent className="flex items-center gap-2 justify-center flex-col">
            <p>Payment made successfully through Stripe payment gateway.</p>
            <Button onClick={handleReturn} className="w-fit">
              Return
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
