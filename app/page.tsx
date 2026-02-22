import ExploreBtn from "@/components/ExploreBtn"
import EventCard from "@/components/EventCard"
import HomePageAnalytics from "@/components/HomePageAnalytics"
import { events } from "@/lib/constants"

const Page = () => {
  return (
    <section>
      <HomePageAnalytics />
      <h1 className="text-center">The hub for Every Dev <br /> Event you Can&apos;t Miss</h1>
      <p className="text-center mt-5">Hackathons, Meetups and Conferences, All in One Place</p>

      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Feature Events</h3>

        <ul className="events list-none">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}

export default Page
