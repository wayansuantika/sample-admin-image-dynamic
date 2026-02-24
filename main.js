const STORAGE_KEY = "trainerWebsiteContent";
const defaultContent = {
  title: "Welcome to Your Trainer Website",
  text: "Update this image and text from the admin panel.",
  image: "images/default-banner.svg"
};

function getContent() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultContent;

  try {
    return { ...defaultContent, ...JSON.parse(saved) };
  } catch {
    return defaultContent;
  }
}

function applyContent() {
  const content = getContent();
  const bannerImage = document.getElementById("bannerImage");
  const bannerTitle = document.getElementById("bannerTitle");
  const bannerText = document.getElementById("bannerText");

  bannerImage.src = content.image || defaultContent.image;
  bannerTitle.textContent = content.title || defaultContent.title;
  bannerText.textContent = content.text || defaultContent.text;
}

applyContent();
