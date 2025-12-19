type TypePageTitle = {
    title: string,
}

export function PageTitle(props: TypePageTitle) {
    return <h1>{props.title}</h1>
}