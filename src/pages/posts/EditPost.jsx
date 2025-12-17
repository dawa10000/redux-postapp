
import { Formik } from "formik";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import * as Yup from 'yup';
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { updateTopost } from "./postSlice";

const postFormSchema = Yup.object({
    title: Yup.string().min(5, "Title must have at least 5 character")
        .max(20, "Title must not exceed 20 character").required("title is required"),
    detail: Yup.string().min(10, "Detail must be at least 10 character ")
        .max(100, "Details must not exceed 100 character ").required("Details is required"),
    author: Yup.string().min(4, "Author must have at least 4 character")
        .max(30, "Author must not exceed 30 character").required("Author is required"),

});

export default function EditPost() {
    const { id } = useParams();
    const {toposts} = useSelector((state) => state.postSlice);
    const topost = toposts.find((topost) => topost.id === id);
    const dispatch = useDispatch();
    const nav = useNavigate();

    return (
        <div className="flex  justify-center">
            <Card className="w-full max-w-lg mt-10">
                <CardContent>
                    <Formik
                        initialValues={{
                            title: topost?.title || "",
                            detail: topost?.detail || "",
                            author: topost?.author || "",
                        }}
                        onSubmit={(val) => {
                            dispatch(updateTopost({
                                ...val,
                                id: topost.id
                            }));
                            nav(-1);
                        }}
                        validationSchema={postFormSchema}
                    >
                        {({
                            handleChange,
                            handleSubmit,
                            values,
                            touched,
                            errors,
                        }) => {
                            return (
                                <form onSubmit={handleSubmit}>
                                    <div className="flex flex-col gap-6">
                                        <div className="grid gap-2">
                                            <Label htmlFor="title">Title</Label>
                                            <Input
                                                id="title"
                                                type="text"
                                                name="title"
                                                onChange={handleChange}
                                                value={values.title}
                                                placeholder="Title"
                                            />
                                            {errors.title && touched.title && <p className="text-red-600">{errors.title}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Textarea
                                                name="detail"
                                                onChange={handleChange}
                                                value={values.detail}
                                                placeholder="Type your post here."
                                            />
                                            {errors.detail && touched.detail && (
                                                <p className="text-red-600">{errors.detail}</p>
                                            )}
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="author">Author</Label>
                                            <Input
                                                id="author"
                                                type="text"
                                                name="author"
                                                onChange={handleChange}
                                                value={values.author}
                                                placeholder="Alan Smith"
                                            />
                                            {errors.author && touched.author && <p className="text-red-600">{errors.author}</p>}
                                        </div>

                                        <Button type="submit" className="w-full cursor-pointer">
                                            Submit
                                        </Button>
                                    </div>
                                </form>
                            );
                        }}
                    </Formik>
                </CardContent>
            </Card>
        </div>
    );
};

