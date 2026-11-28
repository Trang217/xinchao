type FieldError = {
    errors?: string[]
}

export default function FieldError({errors}: FieldError) {
    if(!errors?.length) return null;

  return (
    <div role="alert">
      {
        errors.map((err, index)=> {
            return (
                <p key={index} className="text-sm text-red-500">{err}</p>
            )
        })
      }
    </div>
  )
}
