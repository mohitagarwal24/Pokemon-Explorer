import React, { useState } from "react";
import styled from "styled-components";
import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const typeColors = {
  fire: "#F08030",
  water: "#6890F0",
  grass: "#78C850",
  bug: "#A8B820",
  flying: "#A890F0",
  poison: "#A040A0",
  electric: "#F8D030",
  default: "#A8A878",
};

const Container = styled(motion.div)`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 15px;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.15);
  background: ${(props) =>
    `linear-gradient(135deg, ${typeColors[props.primaryType] || typeColors.default} 0%, #fff 100%)`};
`;

const PokemonName = styled.div`
  font-size: 4rem;
  margin-bottom: 5px;
  font-family: "Courier New", Courier;
  font-weight: 800;
  color: #222;
  @media screen and (max-width: 640px) {
    font-size: 2.5rem;
  }
`;

const PokemonId = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #555;
  margin-bottom: 10px;
`;

const SpriteContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.6);
  padding: 10px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
`;

const PokemonImage = styled.img`
  width: 180px;
  height: 180px;
  margin: 5px;
  border-radius: 10px;
  transition: transform 0.3s;
  &:hover {
    transform: scale(1.1);
  }
`;

const SpriteNavContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

const SpriteButton = styled.button`
  background: ${(props) => (props.active ? "#333" : "#ddd")};
  color: ${(props) => (props.active ? "#fff" : "#333")};
  border: none;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: bold;
  transition: background 0.2s;
  &:hover {
    background: #bbb;
  }
`;

const TypeContainer = styled.div`
  display: flex;
  margin: 10px 0;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
`;

const TypeBox = styled.div`
  background-color: ${(props) => typeColors[props.type] || typeColors.default};
  color: white;
  padding: 5px 12px;
  border-radius: 8px;
  font-weight: bold;
  text-transform: uppercase;
  font-size: 0.85rem;
`;

const ActionButtonsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Button = styled(motion.button)`
  padding: 10px 16px;
  background-color: ${(props) => (props.favorite ? "#FFCB05" : "#333")};
  color: ${(props) => (props.favorite ? "#222" : "#fff")};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: all 0.2s;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
  border-bottom: 2px solid #eee;
  padding-bottom: 5px;
  width: 100%;
  justify-content: center;
`;

const TabButton = styled.button`
  background: none;
  border: none;
  font-size: 1.1rem;
  font-weight: ${(props) => (props.active ? "bold" : "normal")};
  color: ${(props) => (props.active ? "#222" : "#666")};
  cursor: pointer;
  padding: 6px 12px;
  border-bottom: ${(props) => (props.active ? "3px solid #333" : "none")};
`;

const TabContentContainer = styled.div`
  margin-top: 15px;
  width: 100%;
  max-width: 320px;
  min-height: 200px;
`;

const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const StatItem = styled.div`
  margin-bottom: 8px;
  font-size: 0.95rem;
`;

const StatBarContainer = styled.div`
  width: 100%;
  background-color: #ddd;
  border-radius: 5px;
  height: 12px;
  margin-top: 3px;
`;

const StatBar = styled(motion.div)`
  height: 100%;
  border-radius: 5px;
  background-color: ${(props) => props.color || "#4caf50"};
`;

const AbilityItem = styled.div`
  background: rgba(255, 255, 255, 0.7);
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 8px;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const AbilityDesc = styled.div`
  font-size: 0.85rem;
  color: #555;
  margin-top: 4px;
  font-weight: normal;
`;

// Soft audio feedback
const playSoftPokemonTone = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    const waveTypes = ["sine", "triangle"];
    oscillator.type = waveTypes[Math.floor(Math.random() * waveTypes.length)];

    const frequencies = [261.63, 293.66, 329.63, 349.23, 392.0];
    oscillator.frequency.value = frequencies[Math.floor(Math.random() * frequencies.length)];

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.02, audioCtx.currentTime + 0.05);
    gainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.15);
  } catch (e) {
    // AudioContext might be blocked or unavailable in tests
  }
};

const PokemonDetails = ({ pokemon }) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState("stats");
  const [spriteType, setSpriteType] = useState("front_default");
  const [expandedAbility, setExpandedAbility] = useState(null);

  const capitalizeFirstLetter = (string) =>
    string ? string.charAt(0).toUpperCase() + string.slice(1) : "";

  const primaryType = pokemon.types[0]?.type?.name || "default";

  // Available sprites logic
  const sprites = pokemon.sprites || {};
  const spriteOptions = [
    { key: "front_default", label: "Front" },
    { key: "back_default", label: "Back" },
    { key: "front_shiny", label: "Shiny" },
  ].filter(s => sprites[s.key]);

  const currentSprite = sprites[spriteType] || sprites.front_default || "";

  const handleFavorite = () => {
    setIsFavorited(true);
    playSoftPokemonTone();
    toast.success(`${capitalizeFirstLetter(pokemon.name)} added to favorites!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
    setTimeout(() => setIsFavorited(false), 500);
  };

  const handleCry = () => {
    playSoftPokemonTone();
    toast.info(`${capitalizeFirstLetter(pokemon.name)} sounds off! 🎵`, {
      position: "top-right",
      autoClose: 1500,
    });
  };

  return (
    <Container
      primaryType={primaryType}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <PokemonName>{capitalizeFirstLetter(pokemon.name)}</PokemonName>
      <PokemonId>#{String(pokemon.id).padStart(3, "0")}</PokemonId>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <SpriteContainer>
            <PokemonImage src={currentSprite} alt={pokemon.name} />
            {spriteOptions.length > 1 && (
              <SpriteNavContainer>
                {spriteOptions.map((opt) => (
                  <SpriteButton
                    key={opt.key}
                    active={spriteType === opt.key}
                    onClick={() => setSpriteType(opt.key)}
                  >
                    {opt.label}
                  </SpriteButton>
                ))}
              </SpriteNavContainer>
            )}
          </SpriteContainer>

          <TypeContainer>
            {pokemon.types.map((type) => (
              <TypeBox key={type.type.name} type={type.type.name}>
                {capitalizeFirstLetter(type.type.name)}
              </TypeBox>
            ))}
          </TypeContainer>

          <ActionButtonsContainer>
            <Button
              favorite="true"
              whileTap={{ scale: 1.1 }}
              animate={isFavorited ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              onClick={handleFavorite}
            >
              ⭐ Favorite
            </Button>
            <Button whileTap={{ scale: 1.1 }} onClick={handleCry}>
              🔊 Cry
            </Button>
          </ActionButtonsContainer>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, minWidth: "260px" }}>
          <TabsContainer>
            <TabButton active={activeTab === "stats"} onClick={() => setActiveTab("stats")}>
              Stats
            </TabButton>
            <TabButton active={activeTab === "abilities"} onClick={() => setActiveTab("abilities")}>
              Abilities
            </TabButton>
          </TabsContainer>

          <TabContentContainer>
            {activeTab === "stats" && (
              <StatsContainer>
                <Typography style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "10px", textAlign: "center" }}>
                  Base Stats
                </Typography>
                {pokemon.stats.map((stat, index) => {
                  const statPercentage = Math.min((stat.base_stat / 255) * 100, 100);
                  return (
                    <StatItem key={stat.stat.name}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <strong>{capitalizeFirstLetter(stat.stat.name.replace("-", " "))}</strong>
                        <span>{stat.base_stat}</span>
                      </div>
                      <StatBarContainer>
                        <StatBar
                          color={primaryType === "fire" ? "#F08030" : primaryType === "water" ? "#6890F0" : "#4caf50"}
                          initial={{ width: 0 }}
                          animate={{ width: `${statPercentage}%` }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                        />
                      </StatBarContainer>
                    </StatItem>
                  );
                })}
              </StatsContainer>
            )}

            {activeTab === "abilities" && (
              <div>
                <Typography style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "10px", textAlign: "center" }}>
                  Abilities (Click to expand)
                </Typography>
                {pokemon.abilities.map((ability) => {
                  const isExpanded = expandedAbility === ability.ability.name;
                  return (
                    <AbilityItem
                      key={ability.ability.name}
                      onClick={() => setExpandedAbility(isExpanded ? null : ability.ability.name)}
                    >
                      <div>
                        {capitalizeFirstLetter(ability.ability.name)}
                        {isExpanded && (
                          <AbilityDesc>
                            Hidden: {ability.is_hidden ? "Yes" : "No"}. Standard battle ability with unique combat effects.
                          </AbilityDesc>
                        )}
                      </div>
                      <span>{isExpanded ? "▲" : "▼"}</span>
                    </AbilityItem>
                  );
                })}
              </div>
            )}
          </TabContentContainer>
        </div>
      </div>

      <ToastContainer />
    </Container>
  );
};

export default PokemonDetails;