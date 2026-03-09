import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

interface VehicleProps {
  type: string;
  price: string;
  time: string;
  image: any;
  isSelected?: boolean;
  onPress: () => void;
}

const VehicleCard: React.FC<VehicleProps> = ({
  type,
  price,
  time,
  image,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className={`flex-row items-center p-4 mb-3 rounded-3xl border-2 ${
        isSelected ? "border-zinc-900 bg-zinc-50" : "border-zinc-100 bg-white"
      }`}
    >
      <Image source={image} className="w-20 h-12" resizeMode="contain" />
      <View className="ml-4 flex-1">
        <Text className="text-zinc-900 font-bold text-lg">{type}</Text>
        <Text className="text-zinc-400 text-sm">{time} away</Text>
      </View>
      <Text className="text-zinc-900 font-bold text-lg">{price}</Text>
    </TouchableOpacity>
  );
};

export default VehicleCard;
