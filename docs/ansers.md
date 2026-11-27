Form is fake: src/components/Shabbat.astro:94 logs data and shows an alert instead of sending submissions.

you right - you should delete this form adn add sticky button that will take the user in new page to this form foor register to hear about the yeshiva or sign up:
https://docs.google.com/forms/d/e/1FAIpQLSdDJzNrF_4Q7zU3v5NcCtoGq7iI2CC0OkD3sBU4NxP_GPh2lg/viewform

also add sticky button for whatsapp chat with the phone number for deatils


about the media:
https://www.youtube.com/watch?v=oOcZTGw_vZ4
this is video of the raabit calling the students to signup and joint he yeshiva


these are more videos of the rabbi for example (about his learingng contet these are lessons of 40 - 60 minutes
)https://www.youtube.com/watch?v=7bm9DY6EfEA
https://www.youtube.com/watch?v=l9IsMoqjtFY
https://www.youtube.com/watch?v=8gr7Kb355dQ


 Missing real media: no public/og.jpg, public/logo.png, rabbi photos, gallery images, haskama letter image, book images, or hero video/photo
i have added some images in the public dir - check them

YouTube is still placeholder: src/data/content.ts:78 - fix this and fill with what i gave you


 Event date/schema is placeholder or likely wrong: src/data/content.ts:19
 what i shows?


 Spec asks for a “שיעורים ושיחות” section, but the current page skips it
 should be just small section for youtube urls links (with the framer) so the student can see teh rabby lessons style


  Contact section has phone/WhatsApp/email, but no map embed.
  add map coordiante for ישוב נריה


  do i have more mock data?


  for now i dont have domain - i will use the vercel guvven domain for :
  yeshivat-leavdecha

  