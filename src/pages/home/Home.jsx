import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useSelector } from "react-redux";
import DeletePost from "../posts/DeletePost";
import { Edit } from "lucide-react";
import { useNavigate } from "react-router";








export default function Home() {

  const {toposts} = useSelector((state) => state.postSlice);

  const nav = useNavigate();
  console.log(toposts);
 
  return (
    <div className="mt-5 grid grid-cols-3 gap-5">
      {toposts.map((topost, index) => {
        return <Card key={topost.id}>
          <CardHeader>
            <CardTitle>{topost.title}</CardTitle>
          </CardHeader>
          <CardContent className='text-sm'>
            <p>{topost.detail}</p>
          </CardContent>
          <CardDescription>
            <h2 className="p-5">- {topost.author}</h2>
          </CardDescription>

          <CardFooter className={'flex flex-col justify-start items-start'}>
            <div className="mt-5">
              <Button
                onClick={() => nav(`/edit-topost/${topost.id}`)}
                variant={'ghost'}>
                <Edit />
              </Button>
              <DeletePost index={index} />

            </div>
          </CardFooter>

        </Card>

      })}



    </div>
  )
}
