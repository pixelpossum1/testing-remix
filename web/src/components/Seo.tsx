import {Helmet} from './Helmet'

type Props = {
  title: string
  description?: string
}

export function Seo({title, description}: Props) {
  return <Helmet title={title} description={description} />
}
