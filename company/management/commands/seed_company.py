from django.core.management.base import BaseCommand

from company.models import Resource, TeamMember

TEAM = [
    ("Your Name", "Founder and Lead Developer", "Replace this with a short line about yourself.", 1),
    ("Team Member", "AI and Automation Engineer", "Replace this with a short line about this person.", 2),
    ("Team Member", "Designer and Marketing Lead", "Replace this with a short line about this person.", 3),
]

ARTICLES = [
    {
        "slug": "signs-you-need-custom-software",
        "title": "5 signs your business needs custom software",
        "category": "web",
        "summary": "If your team fights its tools every day, it may be time to build something that fits.",
        "read_minutes": 4,
        "content": (
            "Off-the-shelf software works well until your process stops fitting it. The first sign is spreadsheets: when important work lives in files that people copy and email around, mistakes are only a matter of time.\n\n"
            "The second sign is workarounds. If your team keeps a list of steps to get around what the tool cannot do, you are paying for software and for the time lost working around it. The third is paying per user for features nobody uses.\n\n"
            "The fourth sign is tools that do not talk to each other, so data is typed in twice. The fifth is growth: what worked for five people breaks at fifty. If two or three of these sound familiar, a short discovery call is a good next step."
        ),
    },
    {
        "slug": "chatbot-or-ai-agent",
        "title": "Chatbot or AI agent: which one do you need?",
        "category": "ai",
        "summary": "A chatbot answers questions. An agent takes actions. Here is how to choose.",
        "read_minutes": 5,
        "content": (
            "A chatbot is the right choice when people mostly need answers: opening hours, prices, delivery times, how a product works. It is quick to build and safe, because it only talks.\n\n"
            "An AI agent goes further. It can look up an order, issue a refund within limits, update your CRM or book a meeting. That makes it more useful, and it also means it needs clear rules and a person to approve anything risky.\n\n"
            "A good rule is to start with a chatbot for common questions, then add actions one at a time as you gain trust in how it behaves."
        ),
    },
    {
        "slug": "wordpress-or-shopify",
        "title": "WordPress or Shopify: how to choose",
        "category": "web",
        "summary": "Both are good. The right one depends on what you sell and how you work.",
        "read_minutes": 4,
        "content": (
            "Choose Shopify if your main goal is selling products online and you want to launch quickly. Hosting, security and checkout are handled for you, so you can focus on products and marketing.\n\n"
            "Choose WordPress if content matters as much as the shop, for example a blog, guides or a service business with a few products. With WooCommerce you also keep full control and avoid platform fees.\n\n"
            "If you have unusual requirements, such as special pricing or a business-to-business portal, it is worth talking to a developer before you decide."
        ),
    },
    {
        "slug": "seo-basics-small-business",
        "title": "SEO basics for a small business website",
        "category": "marketing",
        "summary": "Four simple things that help the right customers find you on Google.",
        "read_minutes": 6,
        "content": (
            "Start with speed and mobile. If your pages load slowly or are hard to use on a phone, visitors leave and Google notices. Test your site on your own phone before anything else.\n\n"
            "Next, make each page about one clear thing, and use the words your customers actually search for in the title and headings. Then add helpful content: answer the questions customers ask you every week.\n\n"
            "Finally, set up your Google Business Profile if you serve a local area, and ask happy customers for reviews. SEO takes months, so measure enquiries, not just rankings."
        ),
    },
]


class Command(BaseCommand):
    help = "Adds sample team members and articles (safe to run more than once)."

    def handle(self, *args, **options):
        for name, role, bio, order in TEAM:
            TeamMember.objects.get_or_create(name=name, role=role, defaults={"bio": bio, "order": order})
        for data in ARTICLES:
            slug = data.pop("slug")
            Resource.objects.get_or_create(slug=slug, defaults=data)
        self.stdout.write(self.style.SUCCESS("Sample data added. Edit it in /admin/."))