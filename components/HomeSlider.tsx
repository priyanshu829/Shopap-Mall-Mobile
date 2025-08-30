import React from "react";
import { Dimensions, ImageBackground, StyleSheet, Text, View } from "react-native";
import Swiper from "react-native-swiper";

const { width } = Dimensions.get("window");

const slides = [
  {
    image: "https://res.cloudinary.com/dia93bljp/image/upload/v1742379287/top-view-steel-hammer-with-other-construction-elements-tools_efrhqn.jpg",
    title: "Hardware & Tools",
    subtitle: "Get quality tools and hardware for your DIY projects and repairs. Shop trusted brands and essentials.",
  },
  {
    image: "https://res.cloudinary.com/dia93bljp/image/upload/v1742379275/vecteezy_rack-of-shirts-hanging-on-a-clothes-rack_45944196_lu0wjm.jpg",
    title: "Laundry & Dry Cleaning",
    subtitle: "Enjoy fresh, clean clothes with convenient laundry and dry cleaning services.",
  },
  {
    image: "https://res.cloudinary.com/dia93bljp/image/upload/v1742379286/vecteezy_ai-generated-row-of-shoes-on-tiled-floor_41487839_w1ibnz.jpg",
    title: "Footwear & Accessories",
    subtitle: "Step out in style with the latest footwear and accessories for all ages.",
  },
];

function HomeSlider() {
  return (
    <View style={{ height: 200 }}>
      <Swiper
        autoplay
        loop
        dotStyle={{ backgroundColor: "rgba(255,255,255,0.5)" }}
        activeDotStyle={{ backgroundColor: "#B8131B" }}
      >
        {slides.map((slide, index) => (
          <ImageBackground
            key={index}
            source={{ uri: slide.image }}
            style={styles.slide}
            imageStyle={{ borderRadius: 12 }}
          >
            <View style={styles.textBox}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.subtitle}>{slide.subtitle}</Text>
            </View>
          </ImageBackground>
        ))}
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    width: width - 32,
    marginHorizontal: 16,
    height: 200,
    justifyContent: "flex-end",
    borderRadius: 12,
    overflow: "hidden",
  },
  textBox: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
  },
});

export default HomeSlider;
