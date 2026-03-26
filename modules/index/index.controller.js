export const getHello = (req, res) => {
  res.json({ message: 'Yo ma Bois!' })
}

export const postData = (req, res) => {
  const data = req.body
  res.json({
    message: 'Posting data success!',
    data
  })
}